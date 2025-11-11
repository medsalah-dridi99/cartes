import NumberAnimalObjectFlipCard from './Components/NumberAnimalObjectFlipCard';

function App() {
  const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100vw',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #8fa6ff, #c084fc)',
  },
};

  return (
    <div style={styles.container}>
         <NumberAnimalObjectFlipCard/>
       </div>
  );
}


export default App;
