export async function onRequest() {
  const url =
    "http://api.irishrail.ie/realtime/realtime.asmx/getStationDataByNameXML?StationDesc=Shankill";
  const response = await fetch(url);
  const xml = await response.text();

  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}