

"use client";
import React from "react";
import Link from "next/link";

export default class NotFound extends React.Component {
    render() {
        return (
            <div>
                <h1>Page Not Found</h1>
                <p>The page you are looking for does not exist.</p>
                <Link href= "/">Go Back Home</Link>
            </div>    

    );
    }
}