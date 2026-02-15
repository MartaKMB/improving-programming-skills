import { getTheBestPromotionForDate } from "../getTheBestPromotionForDate";

const getPromotionList = () => [
    {
        id: 0,
        name: "promocja 0",
        dateStart: new Date("2025-02-03"),
        dateEnd: new Date("2025-02-23"),
        discount: {
            code: "MMB_CODE_0",
            percentage: 40,
        }
    },
    {
        id: 1,
        name: "promocja 1",
        dateStart: new Date("2025-01-03"),
        dateEnd: new Date("2025-02-13"),
        discount: {
            code: "MMB_CODE_1",
            percentage: 25,
        }
    },
    {
        id: 2,
        name: "promocja 2",
        dateStart: new Date("2025-02-03"),
        dateEnd: new Date("2025-02-05"),
        discount: {
            code: "MMB_CODE_2",
            percentage: 65,
        }
    },
    {
        id: 3,
        name: "promocja 3",
        dateStart: new Date("2025-01-03"),
        dateEnd: new Date("2025-01-05"),
        discount: {
            code: "MMB_CODE_3",
            percentage: 85,
        }
    }
];

describe("getTheBestPromotionForDate", () => {
    it("should return the best promotion for date", () => {
        const promotions = getPromotionList();
        const date = new Date("2025-02-04");
        const result = getTheBestPromotionForDate(date, promotions);
        
        expect(result).toEqual({
            id: 2,
            name: "promocja 2",
            dateStart: new Date("2025-02-03"),
            dateEnd: new Date("2025-02-05"),
            discount: {
                code: "MMB_CODE_2",
                percentage: 65,
            }
        });
    });

    it("should return nothing when there is no current promotion", () => {
        const promotions = getPromotionList();
        const date = new Date("2025-01-01");
        const result = getTheBestPromotionForDate(date, promotions);

        expect(result).toBeUndefined();
    })
});
