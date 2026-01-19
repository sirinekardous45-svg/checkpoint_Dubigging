// src/App.js
import React from "react";
import "./App.css";

class App extends React.Component {
    state = {
        Person: {
            fullName: "Sara Stark",
            bio: "Développeuse React passionnée",
            imgSrc: "https://randomuser.me/api/portraits/women/44.jpg",
            profession: "Développeuse Web",
        },
        shows: false,
        interval: 0,
    };

    // دالة باش تبدّل الظهور
    toggleShow = () => {
        this.setState({ shows: !this.state.shows });
    };

    // بعد ما الكمبوننت يتحمّل
    componentDidMount() {
        this.timerID = setInterval(() => {
            this.setState({ interval: this.state.interval + 1 });
        }, 1000);
    }

    // قبل ما الكمبوننت يتشال
    componentWillUnmount() {
        clearInterval(this.timerID);
    }

    render() {
        const { fullName, bio, imgSrc, profession } = this.state.Person;

        return ( <
            div className = "App" >
            <
            h1 > Profile App < /h1> <
            button className = "App-button"
            onClick = { this.toggleShow } > { this.state.shows ? "Cacher Profil" : "Afficher Profil" } <
            /button>

            {
                this.state.shows && ( <
                    div className = "profile" >
                    <
                    img src = { imgSrc }
                    alt = { fullName }
                    className = "profile-img" / >
                    <
                    h2 > { fullName } < /h2> <
                    p > { bio } < /p> <
                    p > { profession } < /p> <
                    /div>
                )
            }

            <
            p > Temps écoulé depuis le montage: { this.state.interval }
            secondes < /p> <
            /div>
        );
    }
}

export default App;