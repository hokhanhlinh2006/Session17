import React, { Component } from "react";

type State = { isLoggedIn: boolean };

class LoginStatus extends Component<{}, State> {
  state: State = { isLoggedIn: false };

  toggleLogin = () => {
    this.setState(prev => ({ isLoggedIn: !prev.isLoggedIn }));
  };
  render() {
    const { isLoggedIn } = this.state;
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
  <h2>{isLoggedIn ? "Xin chào, Linh !" : "Vui lòng đăng nhập để tiếp tục."}</h2>
  <button 
    style={{ color: "blue" }} 
    onClick={this.toggleLogin} 
  >
    {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
  </button>
</div>
    );
  }
}
export default LoginStatus;