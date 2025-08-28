import { useNavigate } from "react-router"

export default function LandingPage () {
  const navigate = useNavigate()
  return (
    <>
      <h1>Home</h1>
      <p>Esta es una página de ejemplo para crear un React Router desde cero</p>
      <button onClick={() => navigate('/pokegrid')}>Ir a Pokedex</button>
    </>
  )
}