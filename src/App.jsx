import "./App.css";

import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import Profile from "./components/Profile";
import Card from "./components/Card";
import EmployeeCard from "./components/EmployeeCard";
import CourseCard from "./components/CourseCard";
import MovieCard from "./components/MovieCard";
import BookCard from "./components/BookCard";
import RestaurantCard from "./components/RestaurantCard";
import TravelCard from "./components/TravelCard";
import TeamCard from "./components/TeamCard";
import ServiceCard from "./components/ServiceCard";
import FeatureCard from "./components/FeatureCard";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutCard from "./components/AboutCard";
import SkillsCard from "./components/SkillsCard";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutCard />
      <SkillsCard />

      <Header />
      <Main />
      <Profile />

      <div className="grid">

        {/* Student Cards */}

        <Card
          image="https://picsum.photos/200"
          title="Student 1"
          description="Python Student"
          button="View"
        />

        <Card
          image="https://picsum.photos/201"
          title="Student 2"
          description="React Student"
          button="View"
        />

        <Card
          image="https://picsum.photos/202"
          title="Student 3"
          description="Django Student"
          button="View"
        />

        {/* Product Cards */}

        <Card
          image="https://picsum.photos/210"
          title="Laptop"
          description="HP Laptop"
          button="Buy"
        />

        <Card
          image="https://picsum.photos/211"
          title="Mobile"
          description="Samsung Galaxy"
          button="Buy"
        />

        <Card
          image="https://picsum.photos/212"
          title="Watch"
          description="Smart Watch"
          button="Buy"
        />

        <Card
          image="https://picsum.photos/213"
          title="Headphones"
          description="Sony Headphones"
          button="Buy"
        />

        <Card
          image="https://picsum.photos/214"
          title="Keyboard"
          description="Mechanical Keyboard"
          button="Buy"
        />

        {/* Employee Card */}

        <EmployeeCard
          name="Rahul"
          designation="Developer"
          salary="₹50,000"
          department="IT"
        />

        {/* Course Card */}

        <CourseCard
          course="React Development"
          duration="3 Months"
          trainer="John"
          fee="₹5000"
        />

        {/* Movie Card */}

        <MovieCard
          poster="https://picsum.photos/215"
          title="Avengers"
          genre="Action"
          rating="9.5"
          year="2019"
        />

        {/* Book Card */}

        <BookCard
          cover="https://picsum.photos/216"
          title="Python Programming"
          author="Mark Lutz"
          price="₹699"
          category="Programming"
        />

        {/* Restaurant Card */}

        <RestaurantCard
          image="https://picsum.photos/217"
          name="Paradise"
          cuisine="Biryani"
          rating="4.8"
          location="Hyderabad"
        />

        {/* Travel Card */}

        <TravelCard
          image="https://picsum.photos/218"
          place="Paris"
          country="France"
          description="Beautiful tourist destination."
        />

        {/* Team Card */}

        <TeamCard
          image="https://picsum.photos/219"
          name="John"
          role="Frontend Developer"
        />

        {/* Service Card */}

        <ServiceCard
          icon="💻"
          title="Web Development"
          description="Responsive websites"
        />

        {/* Feature Cards */}

        <FeatureCard title="Feature 1" description="Fast Performance" />
        <FeatureCard title="Feature 2" description="Secure Application" />
        <FeatureCard title="Feature 3" description="Responsive Design" />
        <FeatureCard title="Feature 4" description="Cloud Ready" />
        <FeatureCard title="Feature 5" description="SEO Friendly" />
        <FeatureCard title="Feature 6" description="Easy to Use" />
        <FeatureCard title="Feature 7" description="Modern UI" />
        <FeatureCard title="Feature 8" description="24/7 Support" />

      </div>

      <Footer />
    </>
  );
}

export default App;