import React from "react";
import { screen, render } from "@testing-library/react";
import user from "@testing-library/user-event";
import ListElement from "../ListElement";

describe("<ListElement />", () => {
    it("should render single product", () => {
        const removeMock = jest.fn();
        const addMock = jest.fn();
        const productMock = {
            id: "1",
            name: "produkt 1",
            price: 19,
            quantity: 3
        };

        render(<ListElement product={productMock} onRemove={removeMock} onAdd={addMock} />);

        const listElement = screen.getByText(productMock.name);

        expect(listElement).toBeVisible();
    });

    it("should make ability for user to remove and add", () => {
        const removeMock = jest.fn();
        const addMock = jest.fn();
        const productMock = {
            id: "2",
            name: "produkt 2",
            price: 49,
            quantity: 4
        };

        render(<ListElement product={productMock} onRemove={removeMock} onAdd={addMock} />);

        const removeBtn = screen.getByRole("button", {
            name: "-1",
        });

        const addBtn = screen.getByRole("button", {
            name: "+1",
        });
      
        user.click(removeBtn);

        expect(removeMock).toBeCalled();
        expect(removeMock).toBeCalledTimes(1);

        user.click(addBtn);

        expect(addMock).toBeCalled();
        expect(addMock).toBeCalledTimes(1);
    });

    it("should not make ability for user to remove product when quantity is 0", () => {
        const removeMock = jest.fn();
        const addMock = jest.fn();
        const productMock = {
            id: "3",
            name: "produkt 3",
            price: 9,
            quantity: 0
        };

        render(<ListElement product={productMock} onRemove={removeMock} onAdd={addMock} />);

        const removeBtn = screen.getByRole("button", {
            name: "-1",
        });

        user.click(removeBtn);

        expect(removeMock).not.toBeCalled();
    })
});
