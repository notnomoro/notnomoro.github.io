import { searchPayload, searchResponse } from "../../lib/searchIndex";

export async function GET() {
  return searchResponse(await searchPayload("en"));
}
