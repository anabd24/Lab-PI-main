import { test, expect } from "@playwright/test"

test.describe("PI Circle Area Lab", () => {

    test("calculates area correctly with valid positive radius", async ({ page }) => {
        let promptFired = false
        let alertFired = false

        page.on("dialog", (dialog) => {
            if (dialog.type() === "prompt" && !promptFired) {
                promptFired = true
                dialog.accept("5")
            } else if (dialog.type() === "alert" && !alertFired) {
                alertFired = true
                expect(dialog.message()).toContain("The Area is: 78.54")
                dialog.accept()
            }
        })

        await page.goto("/")
        // Verify both dialogs fired
        await expect(async () => {
            expect(promptFired).toBe(true)
            expect(alertFired).toBe(true)
        }).toPass()
    })

    test("accepts radius of 1 and displays correct area", async ({ page }) => {
        let promptFired = false
        let alertFired = false

        page.on("dialog", (dialog) => {
            if (dialog.type() === "prompt" && !promptFired) {
                promptFired = true
                dialog.accept("1")
            } else if (dialog.type() === "alert" && !alertFired) {
                alertFired = true
                expect(dialog.message()).toContain("The Area is: 3.14")
                dialog.accept()
            }
        })

        await page.goto("/")
        await expect(async () => {
            expect(promptFired).toBe(true)
            expect(alertFired).toBe(true)
        }).toPass()
    })

    test("accepts decimal radius and calculates correctly", async ({ page }) => {
        let promptFired = false
        let alertFired = false

        page.on("dialog", (dialog) => {
            if (dialog.type() === "prompt" && !promptFired) {
                promptFired = true
                dialog.accept("3")
            } else if (dialog.type() === "alert" && !alertFired) {
                alertFired = true
                expect(dialog.message()).toContain("The Area is: 28.27")
                dialog.accept()
            }
        })

        await page.goto("/")
        await expect(async () => {
            expect(promptFired).toBe(true)
            expect(alertFired).toBe(true)
        }).toPass()
    })

    test("rejects negative radius with validation error", async ({ page }) => {
        let promptFired = false
        let alertFired = false

        page.on("dialog", (dialog) => {
            if (dialog.type() === "prompt" && !promptFired) {
                promptFired = true
                dialog.accept("-5")
            } else if (dialog.type() === "alert" && !alertFired) {
                alertFired = true
                expect(dialog.message()).toBe("Please enter a positive number")
                dialog.accept()
            }
        })

        await page.goto("/")
        await expect(async () => {
            expect(promptFired).toBe(true)
            expect(alertFired).toBe(true)
        }).toPass()
    })

    test("rejects zero as radius with validation error", async ({ page }) => {
        let promptFired = false
        let alertFired = false

        page.on("dialog", (dialog) => {
            if (dialog.type() === "prompt" && !promptFired) {
                promptFired = true
                dialog.accept("0")
            } else if (dialog.type() === "alert" && !alertFired) {
                alertFired = true
                expect(dialog.message()).toBe("Please enter a positive number")
                dialog.accept()
            }
        })

        await page.goto("/")
        await expect(async () => {
            expect(promptFired).toBe(true)
            expect(alertFired).toBe(true)
        }).toPass()
    })

    test("rejects non-numeric input with validation error", async ({ page }) => {
        let promptFired = false
        let alertFired = false

        page.on("dialog", (dialog) => {
            if (dialog.type() === "prompt" && !promptFired) {
                promptFired = true
                dialog.accept("abc")
            } else if (dialog.type() === "alert" && !alertFired) {
                alertFired = true
                expect(dialog.message()).toBe("Please enter a valid number")
                dialog.accept()
            }
        })

        await page.goto("/")
        await expect(async () => {
            expect(promptFired).toBe(true)
            expect(alertFired).toBe(true)
        }).toPass()
    })

    test("rejects input with special characters", async ({ page }) => {
        let promptFired = false
        let alertFired = false

        page.on("dialog", (dialog) => {
            if (dialog.type() === "prompt" && !promptFired) {
                promptFired = true
                dialog.accept("@#$%")
            } else if (dialog.type() === "alert" && !alertFired) {
                alertFired = true
                expect(dialog.message()).toBe("Please enter a valid number")
                dialog.accept()
            }
        })

        await page.goto("/")
        await expect(async () => {
            expect(promptFired).toBe(true)
            expect(alertFired).toBe(true)
        }).toPass()
    })

    test("rejects empty string input", async ({ page }) => {
        let promptFired = false
        let alertFired = false

        page.on("dialog", (dialog) => {
            if (dialog.type() === "prompt" && !promptFired) {
                promptFired = true
                dialog.accept("")
            } else if (dialog.type() === "alert" && !alertFired) {
                alertFired = true
                expect(dialog.message()).toBe("Operation cancelled, please enter radius")
                dialog.accept()
            }
        })

        await page.goto("/")
        await expect(async () => {
            expect(promptFired).toBe(true)
            expect(alertFired).toBe(true)
        }).toPass()
    })

    test("rejects whitespace-only input", async ({ page }) => {
        let promptFired = false
        let alertFired = false

        page.on("dialog", (dialog) => {
            if (dialog.type() === "prompt" && !promptFired) {
                promptFired = true
                dialog.accept("   ")
            } else if (dialog.type() === "alert" && !alertFired) {
                alertFired = true
                expect(dialog.message()).toBe("Operation cancelled, please enter radius")
                dialog.accept()
            }
        })

        await page.goto("/")
        await expect(async () => {
            expect(promptFired).toBe(true)
            expect(alertFired).toBe(true)
        }).toPass()
    })

    test("page has a title", async ({page}) => {
        await page.goto("/")
        const title = page.locator("h1")
        await expect(title).not.toBeEmpty()
        await expect(title).toBeVisible()
    })

    test("page has a p tag on the page", async ({page}) => {
        await page.goto("/")
        const description = page.locator("p")
        await expect(description).not.toBeEmpty()
        await expect(description).toBeVisible()
    })
})
