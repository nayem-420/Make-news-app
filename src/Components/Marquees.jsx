import React from "react";
import Marquee from "react-fast-marquee";

const Marquees = () => {
  return (
    <div className="flex gap-2 items-center w-11/12 mx-auto bg-gray-100 p-2">
      <button className="btn btn-primary">Latest</button>
      <Marquee pauseOnHover={true}>
        <p>
          Politics: "BREAKING NEWS: Prime Minister to address the nation at 7 PM
          today || Parliament passes new bill || Opposition protests continue
          nationwide"
        </p>
        <p>
          Economy: "URGENT: Dollar hits new high || Stock market shows upward
          trend || Fuel prices expected to decrease || Finance Minister
          announces relief package"
        </p>
        <p>
          Sports: "BREAKING: Bangladesh reaches finals || Thrilling last-over
          victory || Sakib Al Hasan's outstanding performance secures win"
        </p>
        <p>
          Weather: "WEATHER ALERT: Cyclone warning issued for coastal areas ||
          Heavy rainfall expected in next 48 hours || Fishermen advised not to
          venture into sea"
        </p>
        <p>
          International: "BREAKING: Major earthquake strikes Pacific region ||
          Tsunami warning issued || Emergency services on high alert || Death
          toll rising"
        </p>
        <p>
          Technology: "TECH NEWS: New smartphone launch creates market buzz ||
          Cryptocurrency prices surge || Major data breach affects millions of
          users"
        </p>
        <p>
          General/Mixed: "BREAKING NEWS: Traffic congestion relief plan
          announced for capital || Schools declare holiday extension || New
          COVID-19 vaccine doses arriving soon || Public transport fares
          revised"
        </p>
        <p>
          Crime/Safety: "URGENT: Security alert in major cities || Police arrest
          gang members || Cybercrime unit warns against online scams ||
          Emergency helpline activated"
        </p>
      </Marquee>
    </div>
  );
};

export default Marquees;
