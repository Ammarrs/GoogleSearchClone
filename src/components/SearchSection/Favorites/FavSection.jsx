import "./FavSection.css";

function nothing(){}

function FavSection() {
  const favText = "Vite";
  return (
    <div className="addFavSection">
      <div onClick={nothing()} className="addFavButton">
        <div className="addFavInnerButton icon-plus1"></div>
        <div className="Text">Add Favourite</div>
      </div>
      <div onClick={nothing()} className="addFavButton">
        <div className="addFavInnerButton">
          <img src="public\favicon.svg" alt="" />
        </div>
        <div className="Text">{favText}</div>
      </div>
    </div>
  )
}

export default FavSection