export default function StandaloneNotFound() {
  return (
    <main
      className="source-not-found"
      style={{
        color: "#444",
        margin: 0,
        font: "normal 14px/20px Arial, Helvetica, sans-serif",
        minHeight: "100vh",
        backgroundColor: "#fff",
      }}
    >
      <style>
        {
          "@media (prefers-color-scheme: dark) { .source-not-found { background-color: #000 !important; } }"
        }
      </style>
      <div style={{ height: "auto", minHeight: "100%" }}>
        <div
          style={{
            textAlign: "center",
            width: 800,
            marginLeft: -400,
            position: "absolute",
            top: "30%",
            left: "50%",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 150,
              lineHeight: "150px",
              fontWeight: "bold",
              fontFamily: "Arial, Helvetica, sans-serif",
            }}
          >
            404
          </h1>
          <h2
            style={{
              marginTop: 20,
              fontSize: 30,
              fontWeight: "bold",
              fontFamily: "Arial, Helvetica, sans-serif",
            }}
          >
            Not Found
          </h2>
          <p style={{ margin: "1em 0" }}>
            The resource requested could not be found on this server!
          </p>
        </div>
      </div>
    </main>
  );
}
