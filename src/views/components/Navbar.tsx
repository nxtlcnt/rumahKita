import { Link, useLocation } from "react-router-dom";
import { mapController } from "../../controllers";

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Maps", path: "/maps" },
    { label: "Article", path: "/article" },
    { label: "Docs", path: "/docs" },
  ];

  return (
    <div
      className="fixed top-0 left-0 w-full z-50"
      style={{ pointerEvents: "none" }}
    >
      <div className="w-full max-w-2xl mx-auto px-4 pt-4">
        <nav
          aria-label="Primary"
          className="flex justify-center"
          style={{ pointerEvents: "auto" }}
        >
          <div
            className="grid grid-cols-4 gap-2 rounded-full border border-neutral-200/70
                       bg-white/90 backdrop-blur-sm shadow-sm px-2 py-2 sm:py-3"
          >
            {navItems.map((item) => {
              const isActive =
                item.path === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    console.log("Clicked", item.path);
                    if (location.pathname === "/maps")
                      mapController.destroyMap();
                  }}
                  className={[
                    "w-full text-center text-xs sm:text-sm font-semibold rounded-full transition px-2 py-2 sm:py-3",
                    isActive
                      ? "bg-neutral-200 text-black"
                      : "text-neutral-700 hover:bg-neutral-100",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
