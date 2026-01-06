import { Card, Button, Badge } from 'react-bootstrap';

function ProductCard({ name, price, isAvailable }) {
  return (
    <Card style={{ width: '18rem' }} className="m-3 shadow">
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>Price: ₹{price}</Card.Text>

        {isAvailable ? (
          <Badge bg="success">Available</Badge>
        ) : (
          <Badge bg="danger">Out of Stock</Badge>
        )}

        <div className="d-grid mt-3">
          <Button variant="primary" disabled={!isAvailable}>
            Add to Cart
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
