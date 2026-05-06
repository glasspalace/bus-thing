const requestOptions = {
  method: "GET",
  headers: {
    AccountKey: ""
  },
};

const urlParams = {
    BusStopCode: "01112", // 01112 for bugis, 76059 for tampines
    ServiceNo: "12e" // 12e for bugis, 20 for tampines
}

const endpoint = "https://datamall2.mytransport.sg/ltaodataservice/v3/BusArrival?" + new URLSearchParams(urlParams).toString()

async function getInfo() {

  const now = new Date()

  function outputInfo(bus) {
    if (bus) {
      const arrivalTime = new Date(bus.EstimatedArrival)
      const countdown = arrivalTime - now
      const monitored = (bus.Monitored == 1) ? "Monitored" : "Unmonitored"
      const type = (bus.Type == "DD") ? "double-decker" : "single-decker"
      if (!countdown) {
        return "NA"
      } else {
      return (monitored + " " + type + " " + urlParams.ServiceNo + " at " + arrivalTime.toLocaleTimeString() + ", in " + (Math.floor(countdown / 60000)) + " minutes.")
      }
    } else {
      return "NA"
    }
  }
  
  const info = await fetch(endpoint, requestOptions)
  const jsonInfo = await info.json()

  const libStr = (urlParams.BusStopCode == "01112") ? "At Bugis: " : "At Tampines: "

  console.log(libStr + "(" + urlParams.BusStopCode + ")")

  console.log(outputInfo(jsonInfo.Services[0].NextBus))
  console.log(outputInfo(jsonInfo.Services[0].NextBus2))
  console.log(outputInfo(jsonInfo.Services[0].NextBus3))
}

getInfo()