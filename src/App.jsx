import './App.css';
import LiquidEther from './assets/LiquidEther';

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <LiquidEther
        colors={['#5227FF', '#FF9FFC', '#B19EEF']} // cores do líquido
        mouseForce={20}       // força do mouse
        cursorSize={100}      // tamanho do cursor
        autoDemo={true}       // animação automática
        autoSpeed={0.5}       // velocidade da animação
        autoIntensity={2}     // intensidade do efeito
      />
    </div>
  );
}

