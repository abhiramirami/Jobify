import "./Loading.css";

function Loading() {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <h3>Finding opportunities for you...</h3>
      <p>Please wait while we load the latest jobs.</p>
    </div>
  );
}

export default Loading;
