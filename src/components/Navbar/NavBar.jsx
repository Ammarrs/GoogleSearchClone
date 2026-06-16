import "./NavBar.css";
import "../../../public/icons/icomoon/style.css"

function NavBar() {
  return (
    <nav className="">
      <div className="container">
        <div className="account">
          <img src="../../../public/images/profile2.jpg" alt="" />
        </div>
        <div className="icon-grid"></div>
        <div>
          <a className="photos" href="">Photos</a>
        </div>
        <div>
          <a className="gmail" href="">Gmail</a>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
