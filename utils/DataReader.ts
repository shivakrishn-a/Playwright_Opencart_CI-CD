import * as fs from "fs";
import * as path from "path";
import { parse } from "csv-parse";
import * as xlsx from "xlsx";

export class DataProvider {

    static readJson(filePath: string) {
        const data = fs.readFileSync(filePath, "utf8");
        return JSON.parse(data);
    }

    static readCsv(filePath: string) {
        const data = fs.readFileSync(filePath);
        return parse(data, {
            columns: true,
            skip_empty_lines: true,
        }) as any[];
    }

    static readExcel(filePath: string) {
        const workbook = xlsx.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        return xlsx.utils.sheet_to_json(worksheet, { header: 1 });
    }

}
