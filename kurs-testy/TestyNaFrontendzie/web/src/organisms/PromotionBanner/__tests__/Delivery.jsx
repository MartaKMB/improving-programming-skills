import React from "react";
import { useService, useSelector } from "@xstate/react";
import { screen, render, fireEvent } from "@testing-library/react";
import { MachineContext } from "../../../MachineContext";
import Delivery from "../../Delivery";
import { shipmentMethods } from "../../../types/ShipmentMethod";
import { displayPrice } from "../../../utils/money";

jest.mock("@xstate/react", () => ({
    useService: jest.fn(),
    useSelector: jest.fn(),
  }));
  
describe("<Delivery />", () => {
    let mockSend;
    let mockState;
    let mockUseSelector;

    const renderComponent = () => {
        render(
          <MachineContext.Provider value={null}>
            <Delivery />
          </MachineContext.Provider>
        );
      };
  
    beforeEach(() => {
      mockSend = jest.fn();
      mockState = {
        context: {
          shipmentMethod: null,
        },
      };
  
      useService.mockReturnValue([mockState, mockSend]);

      mockUseSelector = jest.fn().mockReturnValue(0);
      useSelector.mockImplementation(mockUseSelector);

      renderComponent();
    });
  
    it("should display header 'Dostawa'", () => {
        expect(screen.getByText("Dostawa")).toBeInTheDocument();
    });

    it("should display delivery options list", () => {
        shipmentMethods.forEach((method) => {
          expect(screen.getByLabelText(method.name)).toBeInTheDocument();
        });
      });
    
    it("should display delivery price, when price is to low", () => {
        mockUseSelector.mockReturnValue(10);
      
        shipmentMethods.forEach((method) => {
          const expectedPrice =
            10 < (method.freeFrom ?? Infinity) ? displayPrice(method.price) : "darmowa";
          expect(screen.getByText(expectedPrice)).toBeInTheDocument();
        });
    });

    it("should display 'darmowa', when price is high enough", () => {
        mockUseSelector.mockReturnValue(999999);
        renderComponent();
        expect(screen.getByText("darmowa")).toBeInTheDocument();
    });
    
    it("change delivery method should send event XState", () => {
        const firstMethod = shipmentMethods[0];
      
        fireEvent.click(screen.getByLabelText(firstMethod.name));
      
        expect(mockSend).toHaveBeenCalledWith("CHOOSE_SHIPMENT", {
          methodType: firstMethod.type,
        });
    });
})
