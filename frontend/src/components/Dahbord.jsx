import { NavLink } from "react-router-dom";

const Dash = () => {
  return (
    <>
      <div className="bg-orange-600 w-[20%] h-screen fixed space-y-6 pt-16 pl-10 font-bold">
        <div className="flex gap-3 text-white text-xl">
          <i class="fa-solid fa-house"></i>
          <p>Dashboard</p>
        </div>

        <div className="flex gap-3 text-white text-xl">
          <i class="fa-solid fa-book"></i>
          <p>Book</p>
        </div>
        <NavLink to="/addbook">
          {" "}
          <div className="flex gap-3 text-white text-xl">
            <i class="fa-solid fa-plus"></i>
            <p>Add Book</p>
          </div>{" "}
        </NavLink>
        <div className="flex gap-3 text-white text-xl">
          <i class="fa-solid fa-user"></i>
          <p>Customer</p>
        </div>
        <div className="flex gap-3 text-white text-xl">
          <i class="fa-solid fa-cart-shopping"></i>
          <p>Order</p>
        </div>
        <div className="flex gap-3 text-white text-xl">
          <i class="fa-solid fa-truck"></i>
          <p>Add Order</p>
        </div>
        <div className="flex gap-3 text-white text-xl">
          <i class="fa-solid fa-pager"></i>
          <p>Reports</p>
        </div>
        <div className="flex gap-3 text-white text-xl">
          <i class="fa-solid fa-gear"></i>
          <p>Setting</p>
        </div>
      </div>
    </>
  );
};

export default Dash;
