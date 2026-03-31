export const Container = ({ children }) => {
  return (
    <div className="container">
      <div className="row justify-content-center">{children}</div>
    </div>
  );
};
