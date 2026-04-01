import logoImg from '../assets/pulsevisitlogo-removebg-preview.png';

const PulseVisitLogo = () => (
  <img
    src={logoImg}
    alt="PulseVisit Logo"
    className="block h-auto logo-bounce"
    style={{ width: 'clamp(200px, 40vw, 380px)' }}
  />
);

export default PulseVisitLogo;
