import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Lionel Messi",
        bio: "Argentinian professional footballer, widely regarded as one of the greatest players of all time.",
        imgSrc:
          "https://theunn.com/wp-content/uploads/2022/12/Lionel-Messi-Is-Argentinas-Greatest-Soccer-Player-CNN-1536x1024.jpg",
        profession: "Footballer",
      },
      shows: false,
      timeSinceMount: 0,
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prev) => ({
        timeSinceMount: prev.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState((prev) => ({ shows: !prev.shows }));
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    const cardStyle = {
      background: "#f8f9fa",
      borderRadius: "12px",
      boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
      padding: "20px",
      textAlign: "center",
      maxWidth: "300px",
      margin: "30px auto",
      fontFamily: "Arial, sans-serif",
    };

    const imgStyle = {
      width: "100%",
      height: "auto",
      borderRadius: "8px",
    };

    const buttonStyle = {
      padding: "10px 15px",
      background: shows ? "#dc3545" : "#28a745",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "16px",
      marginTop: "15px",
    };

    return (
      <div>
        <h2 style={{ textAlign: "center" }}>
          Time since mounted: {timeSinceMount} seconds
        </h2>
        <div style={{ textAlign: "center" }}>
          <button style={buttonStyle} onClick={this.toggleShow}>
            {shows ? "Hide Profile" : "Show Profile"}
          </button>
        </div>

        {shows && (
          <div style={cardStyle}>
            <img src={person.imgSrc} alt={person.fullName} style={imgStyle} />
            <h2>{person.fullName}</h2>
            <p>
              <strong>Profession:</strong> {person.profession}
            </p>
            <p>{person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
