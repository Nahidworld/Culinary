import Footer from '@/components/Footer';
import Navbar from '@/components/NavBar';
import RegistrationForm from '@/components/RegistrationForm';

export default function Home() {
  return (
    <div>
      <header>
        <div className="Nav">
          <Navbar />
        </div>
        <br />
      </header>
      <main>
        <RegistrationForm />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
