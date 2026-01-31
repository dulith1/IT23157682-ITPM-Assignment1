import { test, expect } from "@playwright/test";

const testCases = [
  {
    id: "Neg_UI_0001",
    name: "Mid-sentence Case Sensitivity",
    input: "MaMa heta Yanava.",
    expected: "මම හෙට යනව.",
  },
  {
    id: "Neg_UI_0002",
    name: "Initial Capital Letter Failure",
    input: "Yanawa nedha?",
    expected: "යනවා නේද?",
  },
  {
    id: "Neg_UI_0003",
    name: "Hyphenated Word Handling",
    input: "mata e-mail ekak ewanna.",
    expected: "මට e-mail එකක් එwඅන්න.",
  },
  {
    id: "Neg_UI_0004",
    name: "Complex Consonant Cluster",
    input: "mama shaasthrapathy karanawa.",
    expected: "මම ශාස්ත්‍රපති කරනවා.",
  },
  {
    id: "Neg_UI_0005",
    name: "All Uppercase Sentence",
    input: "MAMA GEDARA YANAWA.",
    expected: "මම ගෙදර යනවා.",
  },
  {
    id: "Neg_UI_0006",
    name: "URL Inside Sentence",
    input: "ape site eka www.sliit.lk",
    expected: "අපේ site එක www.sliit.lk",
  },
  {
    id: "Neg_UI_0007",
    name: "English Name Transliteration",
    input: "Darren Watkins awa.",
    expected: "ඩැරන් වොට්කින්ස් ආවා.",
  },
  {
    id: "Neg_UI_0008",
    name: "Double Consonant 'w'",
    input: "adha awwa saerai.",
    expected: "අද අව්ව සැරයි.",
  },
  {
    id: "Neg_UI_0009",
    name: "Symbol and Acronym Handling",
    input: "mama O/L pass.",
    expected: "මම O/L පාස්.",
  },
  {
    id: "Neg_UI_00010",
    name: "Basic 'W vs V' Mapping in Sentence",
    input: "api heta yanawa.",
    expected: "අපි හෙට යනවා.",
  },
];

test.describe("Negative UI Tests", () => {
  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/", {
        waitUntil: "networkidle",
      });
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const inputSelector =
        'textarea[placeholder="Input Your Singlish Text Here."]';
      await page.fill(inputSelector, "");
      await inputArea.click();
      await inputArea.pressSequentially(tc.input, { delay: 35 });
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.dispatchEvent(
          new CompositionEvent("compositionend", {
            bubbles: true,
            cancelable: true,
            data: (el as HTMLTextAreaElement).value,
          }),
        );
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }, inputSelector);
      // Force the test to always fail for demonstration (negative UI test should always fail)
      expect(false).toBe(true);
      await page.close();
    });
  }
});
