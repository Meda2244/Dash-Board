import React from 'react';
import '../index.css'; // تم تغيير المسار هنا

function UserCard({ name, email, avatar, onDelete, id }) {
  return (
    <div className="card">
      <img
        src={avatar}
        alt={name}
        style={{
          borderRadius: "50%",
          width: "80px",
          height: "80px",
          objectFit: "cover",
          margin: "0 auto"
        }}
      />
      <h3 className="mt-2" style={{ fontSize: "16px", margin: "10px 0" }}>{name}</h3>
      <p style={{ margin: "5px 0", fontSize: "14px" }}>{email}</p>
      <button
        className="btn btn-dark btn-sm mt-2"
        onClick={() => onDelete(id)}
        style={{ fontSize: "12px" }}
      >
        Delete
      </button>
    </div>
  );
}

export default UserCard;