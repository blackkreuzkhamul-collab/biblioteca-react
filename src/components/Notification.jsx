import './Notification.css';

const Notification = ({ mensaje, mostrar, alCerrar }) => {
  if (!mostrar) return null;

  return (
    <div className="notification">
      <p className="notification__text">{mensaje}</p>
      <button className="notification__close" onClick={alCerrar}>x</button>
    </div>
  );
};

export default Notification;