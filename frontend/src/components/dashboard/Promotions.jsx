import { useEffect, useState, useContext, useRef } from "react";
import { AiFillStar, AiOutlineClose } from "react-icons/ai";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../utils/api";
import { AuthContext } from "../../context/AuthContext";
import CONFIG from "../../utils/config";
import "./styles/Promotions.css";

export default function Promotions() {
  const { user } = useContext(AuthContext);
  const [packages, setPackages] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [promoting, setPromoting] = useState(false);

  const modalRef = useRef();

  // Fetch host packages
  useEffect(() => {
    if (!user) return;
    api
      .get("/travel-packages/")
      .then((res) => {
        const hostPackages = res.data.filter(
          (pkg) => pkg.host?.user?.id === user.id
        );
        setPackages(hostPackages);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [user]);

  // Fetch promotion plans
  useEffect(() => {
    api
      .get("/package-promotions/plans/")
      .then((res) => setPlans(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Close modal when clicking outside
  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setSelectedPackage(null);
    }
  };

  const handleBuyPlan = async (plan) => {
    if (!selectedPackage) return;
    setPromoting(true);

    try {
      const res = await api.post("/package-promotions/create_order/", {
        package_id: selectedPackage.id,
        plan_id: plan.id,
      });

      const { order_id, amount, currency } = res.data;

      const options = {
        key: CONFIG.RAZORPAY_KEY_ID,
        amount: amount * 100,
        currency,
        name: "Travel App",
        order_id,
        handler: async function (response) {
          try {
            await api.post("/package-promotions/verify_payment/", {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            });
            alert("Package promoted successfully!");
            setSelectedPackage(null);
            const pkgRes = await api.get("/travel-packages/");
            const hostPackages = pkgRes.data.filter(
              (pkg) => pkg.host?.user?.id === user.id
            );
            setPackages(hostPackages);
          } catch {
            alert("Payment verification failed");
          }
        },
        prefill: { name: user.full_name, email: user.email },
        theme: { color: "#1e90ff" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert("Error creating payment order");
      console.error(err);
    } finally {
      setPromoting(false);
    }
  };

  if (loading) return <p>Loading packages...</p>;

  return (
    <div className="promotions-page">
      <h1>Promote Your Packages</h1>
      <div className="packages-grid">
        {packages.map((pkg) => (
          <motion.div
            key={pkg.id}
            className={`package-card ${
              pkg.promotions?.some((p) => p.is_active) ? "promoted" : ""
            }`}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="package-image">
              <img
                src={pkg.images?.length ? pkg.images[0].image : "/default_package.jpg"}
                alt={pkg.title}
              />
              {pkg.promotions?.some((p) => p.is_active) && (
                <div className="promoted-badge">
                  <AiFillStar color="#FFD700" /> Promoted
                </div>
              )}
            </div>
            <div className="package-info">
              <h3>{pkg.title}</h3>
              <p className="location">{pkg.location}</p>
              <p className="price">₹{pkg.price_per_person} / person</p>
              <button
                className="btn btn-promote"
                onClick={() => setSelectedPackage(pkg)}
              >
                Promote
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Promotion Modal */}
      <AnimatePresence>
        {selectedPackage && (
          <motion.div
            className="modal-overlay"
            onClick={handleOverlayClick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-content"
              ref={modalRef}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="modal-header">
                <h2>Select Promotion Plan for {selectedPackage.title}</h2>
                <button
                  className="close-modal"
                  onClick={() => setSelectedPackage(null)}
                >
                  <AiOutlineClose size={24} />
                </button>
              </div>
              <div className="plans-grid">
                {plans.map((plan) => (
                  <motion.div
                    key={plan.id}
                    className="plan-card"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
<img
        src={`${CONFIG.API_BASE_URL.replace("/api/", "")}${plan.image}`}
        alt={plan.name}
        className="plan-image"
      />

                    <h3>{plan.name}</h3>
                    <p>Price: ₹{plan.price}</p>
                    <p>Duration: {plan.duration_days} days</p>
                    <p>{plan.features}</p>
                    <button
                      className="btn btn-buy"
                      onClick={() => handleBuyPlan(plan)}
                      disabled={promoting}
                    >
                      Buy & Promote
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
