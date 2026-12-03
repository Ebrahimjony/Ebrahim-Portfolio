
import Banner from '../../Component/Banner';
import Project from '../../Component/Project';
import Contact from './Contract';
import Details from '../../Component/Details';

const Home = () => {
    return (
        <div className=" bg-[#0F172A]">
            <Banner />
            <Details/>
            <Project />
            <Contact />
        </div>
    );
};

export default Home;