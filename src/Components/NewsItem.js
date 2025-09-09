import React from "react";

const NewsItem=(props)=> {
    let { title, description, urlToImage, url, author, date, source } =
      props;

    return (
      <div className="container my-3">
        <div className="card" style={{ width: " 18rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              position: "absolute",
              right: "0",
            }}
          >
            <span
              class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ left: "90%", zIndex: "1" }}
            >
              {source}
              <span class="visually-hidden"></span>
            </span>
          </div>
          <img
            src={
              urlToImage
                ? urlToImage
                : "https://image.cnbcfm.com/api/v1/image/107309868-1696247936658-gettyimages-1243657117-JAPAN_TANKAN.jpeg?v=1739534662&w=1920&h=1080"
            }
            className="card-img-top"
            alt="..."
          />
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>
            <p class="card-text">
              <small class="text-body-secondary">
                By{!author ? "unknown" : author} on{" "}
                {new Date(date).toGMTString()}
              </small>
            </p>
            <a href={url} className="btn btn-sm btn-dark">
              Read More..
            </a>
          </div>
        </div>
      </div>
    );
  }


export default NewsItem;
