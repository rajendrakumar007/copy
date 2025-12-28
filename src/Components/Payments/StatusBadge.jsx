const StatusBadge = ({ status }) => {
  const styles = {
    PAID: "bg-successBg text-success",
    UNPAID: "bg-warningBg text-warning",
    EXPIRED: "bg-dangerBg text-danger",
  };

  return (
    <span className={`px-3 py-1 rounded-pill text-sm ${styles[status]}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
