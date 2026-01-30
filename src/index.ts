import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

app.get("/api/array", (req: Request, res: Response) => {
  // 1.1 Create arrays
  const array1: number[] = [102, 101, 104, 103];
  const array2: number[] = [108, 107, 106, 105];

  // 1.2 Sort arrays (ascending)
  const sortedArray1 = [...array1].sort((a, b) => a - b);
  const sortedArray2 = [...array2].sort((a, b) => a - b);

  // 1.3 Merge arrays
  const mergedArray = [...sortedArray1, ...sortedArray2];

  res.json({
    array1,
    array2,
    sortedArray1,
    sortedArray2,
    mergedArray,
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
