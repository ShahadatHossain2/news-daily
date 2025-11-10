import React, { Suspense, use } from "react";
import Header from "../components/header/Header";
import { Outlet } from "react-router";
import LeftNavBar from "../components/header/LeftNavBar";
import RightNavbar from "../components/header/RightNavbar";

const HomeLayout = () => {
  return (
    <div className="w-11/12 mx-auto">
      <header>
        <Header></Header>
      </header>
      <main className="grid grid-cols-12">
        <aside className="col-span-4 md:col-span-3">
          <Suspense fallback={<span>Loading</span>}>
            <LeftNavBar></LeftNavBar>
          </Suspense>
        </aside>
        <section className="col-span-8 md:col-span-6">
          <Outlet></Outlet>
        </section>
        <aside className="col-span-12 md:col-span-3">
          <RightNavbar></RightNavbar>
        </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
