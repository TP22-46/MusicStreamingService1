import { useAddToCartMutation } from "@/entities/cart";
import type { Pizza } from "@/entities/pizza";
import { getErrorMessage } from "@/shared/lib";
import { Button } from "@/shared/ui";
import './add-to-cart-button.css';

interface AddToCartButtonProps {
  pizza: Pizza;
  disabled?: boolean;
}

export function AddToCartButton({ pizza, disabled }: AddToCartButtonProps) {
  const [addToCart, { isLoading, error }] = useAddToCartMutation();
  const variant = pizza.variants?.find((v) => v.sizeCm === 30) ?? pizza.variants?.[0];

  const handleClick = () => {
    addToCart(variant ? { pizzaVariantId: variant.id } : { pizzaId: pizza.id });
  };

  return (
    <>
      <Button onClick={handleClick} disabled={disabled || isLoading}>
        {isLoading ? 'Добавляем...' : 'В корзину'}
      </Button>
      {error && <p className="add-to-cart__error">{getErrorMessage(error)}</p>}
    </>
  );
}