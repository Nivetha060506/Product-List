import ProductCard from './components/ProductCard';
import { Container, Row } from 'react-bootstrap';

function App() {
  const products = [
    { name: "Laptop", price: 55000, isAvailable: true },
  { name: "Headphones", price: 2000, isAvailable: false },
  { name: "Mobile Phone", price: 25000, isAvailable: true },
  { name: "Smart Watch", price: 5000, isAvailable: true },
  { name: "Bluetooth Speaker", price: 3500, isAvailable: false },
  { name: "Wireless Mouse", price: 800, isAvailable: true },
  { name: "Keyboard", price: 1200, isAvailable: true },
  { name: "Power Bank", price: 1500, isAvailable: false },
  { name: "Tablet", price: 18000, isAvailable: true },
  { name: "USB Flash Drive", price: 600, isAvailable: true }
  ];

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Product List</h2>
      <Row className="justify-content-center">
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </Row>
    </Container>
  );
}

export default App;
