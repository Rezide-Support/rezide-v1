import StickyNav from "./StickyNav";

const ListingOption = () => {
  return (
    <>
      <div className="h-[450px]"></div>
      <StickyNav />
      <div id="address" className="h-20"></div>
      <div className="pb-20">
        <section id="key" className="h-52">
          <div className="bg-gray p-2 text-white">key</div>
        </section>
        <section id="visit" className="h-52 pt-28">
          <div className="bg-gray p-2 text-white">visit</div>
        </section>
        <section id="brokers" className="h-52 pt-28">
          <div className="bg-gray p-2 text-white">brokers</div>
        </section>
        <section id="property" className="h-52 pt-28">
          <div className="bg-gray p-2 text-white">property</div>
        </section>
        <section id="dimensions" className="h-52 pt-28">
          <div className="bg-gray p-2 text-white">dimensions</div>
        </section>
        <section id="amenities" className="h-52 pt-28">
          <div className="bg-gray p-2 text-white">amenities</div>
        </section>
        <section id="project" className="h-52 pt-28">
          <div className="bg-gray p-2 text-white">project</div>
        </section>
        <section id="neighborhood" className="h-52 pt-28">
          <div className="bg-gray p-2 text-white">neighborhood</div>
        </section>
        <section id="recent" className="h-52 pt-28">
          <div className="bg-gray p-2 text-white">recent</div>
        </section>
        <section id="similar" className="h-52 pt-28">
          <div className="bg-gray p-2 text-white">similar</div>
        </section>
        <section id="compare" className="h-96 pt-28">
          <div className="bg-gray p-2 text-white">compare</div>
        </section>
      </div>
    </>
  );
};

export default ListingOption;
