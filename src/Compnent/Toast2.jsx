import { useState, useEffect } from "react";
 import React from "react";
const Toast2 = () => {
  const [toasts, setToasts] = useState([]);
  const timeout = 5000;

  const showToast = (message = "Added Successfully!") => {
    const id =   Math.random();
    setToasts((prev) => [{ id, message, exiting: false }, ...prev]);

    setTimeout(() => startExit(id), timeout);
  };

  const startExit = (id) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    );

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 500);
  };

  useEffect(() => {
    window.showGlobalToast = showToast;
  }, []);

  return (
    <div
      className="position-fixed d-flex flex-column"
      style={{ top: "20px", right: "20px", gap: "10px", zIndex: 9999 }}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`custom-toast d-flex align-items-center position-relative rounded-3 ${
            toast.exiting ? "exit" : "active"
          }`}
          style={{
            width: "280px",
            background: "#fff",
            color: "#000",
            padding: "12px 16px",
            borderLeft: "5px solid rgb(25,135,84)",
            boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
            cursor: "pointer",
          }}
          onClick={() => startExit(toast.id)}  
        >
          <i className="bi bi-check-circle-fill text-success fs-4 me-2"></i>
          <span style={{ fontSize: "14px", flex: 1 }}>{toast.message}</span>
          <i
            className="bi bi-x-lg ms-2"
            style={{ fontSize: "12px", cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              startExit(toast.id);
            }}
          ></i>


          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              height: "3px",
              width: "100%",
              background: "rgb(25,135,84)",
              animation: `progress ${timeout / 1000}s linear forwards`,
            }}
          ></div>
        </div>
      ))}

      <style>{`
        .custom-toast.active { animation: slideIn 0.3s ease forwards; }
        .custom-toast.exit { animation: slideOut 0.5s ease forwards; pointer-events: none; }

        @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
        @keyframes progress { from { width: 100%; } to { width: 0%; } }
      `}</style>
    </div>
  );
};

export default React.memo(Toast2)    ;
