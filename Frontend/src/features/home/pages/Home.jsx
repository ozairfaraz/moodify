import Protected from "../../auth/components/Protected";
import FaceExpression from "../../expression/components/FaceExpression";

const Home = () => {
  return (
    <div>
      <Protected>
        <FaceExpression />
      </Protected>
    </div>
  );
};

export default Home;
