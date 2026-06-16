import FavSection from "./Favorites/FavSection"
import Search from "./Search/Search"
import "./SearchSection.css"

function Page() {
  return (
    <div className="page">
      <div className="logo">Google</div>
      <Search/>
      <FavSection/>
    </div>
  )
}

export default Page