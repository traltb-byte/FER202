//Bước 1: Định nghĩa hàm useReducer để xử lý tăng giảm số lượng
import React, { useReducer } from 'react';
import { Button, ButtonGroup } from 'react-bootstrap';
import { InputGroup, FormControl } from 'react-bootstrap';
//Định nghĩa hàm reducer
function quantityReducer(state, action) {
    switch (action.type) {
        case 'INCREASE':
            return state + 1;
        case 'DECREASE':
            return state > 1 ? state - 1 : state; // Không cho giảm dưới 1
        default:
            return state;
    }
}
function ReducerDemo() {
    //Sử dụng useReducer thay cho useState
    const [quantity, dispatch] = useReducer(quantityReducer, 1);
    const handleIncrease = () => {
        dispatch({ type: 'INCREASE' });
    };
    const handleDecrease = () => {
        dispatch({ type: 'DECREASE' });
    };  
    return (
        <div>
            <div className="p-3">
                <h3>Exercise 1: Update Quantity with useReducer</h3>
                <InputGroup className="mb-3" style={{ maxWidth: '200px' }}> 
                    <Button variant="outline-secondary" onClick={handleDecrease}>-</Button>
                    <FormControl className="text-center" value={quantity} readOnly />
                    <Button variant="outline-secondary" onClick={handleIncrease}>+</Button> 
                </InputGroup>
            </div>
        </div>
    );
}
export default ReducerDemo;