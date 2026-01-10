import "./App.css";

export const Portfolio = () => {
  return (
    <div className="grid gap-6">
      <div className="w-full">
        <p className="break-words whitespace-normal">
          Hi, I'm Harjit Liyal. I'm a software engineer based in NYC. Let's
          connect!
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        <div>
          <p className="break-words whitespace-normal">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam a
            diam nec justo tempor feugiat. Integer volutpat magna ac nibh
            mattis, sed ultricies nisl viverra. Morbi quis pellentesque turpis.
            Cras imperdiet euismod suscipit. Cras maximus, magna in luctus
            porta, ligula ex luctus nisi, ac auctor orci mi in quam. Curabitur
            malesuada magna at urna varius, ac pellentesque mauris bibendum.
            Nullam consequat ultricies lectus, nec faucibus nibh varius
            pharetra.
          </p>
        </div>
        <div>
          <p className="break-words whitespace-normal">
            Class aptent taciti sociosqu ad litora torquent per conubia nostra,
            per inceptos himenaeos. Vestibulum massa dolor, imperdiet hendrerit
            tortor quis, luctus ullamcorper arcu. Cras vitae ultrices sapien,
            sit amet accumsan ante. Sed nec cursus felis. Sed ullamcorper
            vehicula velit. Proin ornare vel orci sit amet rutrum. Quisque
            lobortis, mi ut hendrerit scelerisque, risus tortor vestibulum sem,
            at suscipit libero nisl id ex. Fusce vehicula lorem non neque
            viverra, sed luctus mi congue. Nam nec magna convallis, tempor massa
            tincidunt, consequat nulla.
          </p>
        </div>
      </div>
    </div>
  );
};
