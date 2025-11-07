import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import RightAside from "./RightAside";
import { useLoaderData, useParams } from "react-router";
import Navbar from "../Components/Navbar";
import NewsDetailsCard from "./NewsDetailsCard";

const NewsDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();

  const [news, setNews] = useState({});

  console.log(news);

  useEffect(() => {
    const newsDetails = data.find((singleNews) => singleNews.id == id);
    setNews(newsDetails);
  }, [data, id]);
  return (
    <div>
      <header>
        <Header></Header>
        <Navbar></Navbar>
      </header>
      <main className="w-11/12 mx-auto grid md:grid-cols-12 gap-5 my-3">
        <section className="col-span-9">
          <h1 className="font-bold mb-5">News Details</h1>
          <NewsDetailsCard news={news}></NewsDetailsCard>
        </section>
        <aside className="col-span-3">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
