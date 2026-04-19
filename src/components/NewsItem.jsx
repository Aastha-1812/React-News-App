import React, { Component } from "react";

export default function NewsItem(props) {
  let { title, description, imageUrl, newsUrl, author, date, source } = props;
  return (
    <div className="my-3">
      <div className="card">
        <img src={imageUrl} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <span
            className="badge text-bg-danger "
            style={{ margin: "10px 0px" }}
          >
            {" "}
            Provided by - {source}
          </span>
          <p className="card-text">{description}</p>
          <p className="card-text">
            <small className="text-body-secondary">
              By {author ? author : "unknown"} on {new Date(date).toGMTString()}
            </small>
          </p>
          <a href={newsUrl} target="_blank" className="btn  btn-sm btn-dark">
            Read More
          </a>
        </div>
      </div>
    </div>
  );
}
