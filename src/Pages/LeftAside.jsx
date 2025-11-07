import React, { Suspense } from 'react';
import Categories from './Categories';
import NewsPhoto from './NewsPhoto';

const LeftAside = () => {
    return (
      <div>
        <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
          <Categories></Categories>
        </Suspense>
        <NewsPhoto></NewsPhoto>
      </div>
    );
};

export default LeftAside;