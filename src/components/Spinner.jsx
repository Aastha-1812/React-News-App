import React, { Component } from "react";
import loading from "../assets/loading.gif";

export default function Spinner() {
  return (
    <div className="d-flex justify-content-center">
      <img src={loading} alt="spinner not found " />
    </div>
  );
}
