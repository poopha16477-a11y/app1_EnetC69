import React from "react";

export function Header() {
    const aStyle = {
        display: "inline-block",
        color: "blue",
        margin: "7px",
        textDecoration: "none",
    };
    return (
        <div style={{ backgroundColor: "#ccc" }}>
            <a href='' style={aStyle}>Home</a> |&nbsp;
            <a href='' style={aStyle}>React</a> |&nbsp;
            <a href='' style={aStyle}>React Native</a>
        </div>
    );
} // ✅ เอาวงเล็บปีกกาปิดของ Header มาไว้ตรงนี้!

export function Content() { // ✅ ตอนนี้ Content อยู่ระดับบนสุดแล้ว ไม่ Error แน่นอน
    return (
        <div style={{ textAlign: "center" }}>
            <h2>
                Welcome <br />
                React & React Native
            </h2>
            <br />
            <br />
        </div>
    );
}

export function Footer() {
    return (
        <div style={{ textAlign: "center" }}>
            &copy; {new Date().getFullYear()} All Rights Reserved. <br />
        </div>
    );
}