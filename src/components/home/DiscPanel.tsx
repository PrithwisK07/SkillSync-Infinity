export default function DiscPanel() {
  return (
    <>
      <div className="dk-shade" id="dkShade" aria-hidden="true" />
      <aside className="dk-panel" id="dkPanel" role="dialog" aria-modal="true" aria-labelledby="dkName" inert>
        <button className="dk-x" id="dkX" type="button">
          <span>Eject disc</span>
        </button>{" "}
        <div className="dk-scroll" id="dkScroll">
          <div className="dk-demo" id="dkDemo" />
          <div className="dk-info" id="dkInfo" />
        </div>
      </aside>
    </>
  );
}
