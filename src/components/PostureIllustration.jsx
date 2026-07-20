import "./PostureIllustration.css";

function PostureIllustration({ issue }) {

  return (
    <div className={`illustration ${issue}`}>

      <div className="head"></div>

      <div className="neck"></div>

      <div className="shoulders"></div>

      <div className="spine"></div>

      <div className="hips"></div>

    </div>
  );

}

export default PostureIllustration;