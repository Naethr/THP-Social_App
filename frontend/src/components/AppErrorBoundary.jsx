import React from "react";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("React render error", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="container">
          <h1>Application error</h1>
          <p className="error">{this.state.error.message}</p>
        </main>
      );
    }

    return this.props.children;
  }
}

export default AppErrorBoundary;
