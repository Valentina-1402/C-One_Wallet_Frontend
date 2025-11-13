import { useState } from "react"
import Slider from "rc-slider"

import { Typography } from "../Typography"
import { DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"
import { Label } from "../ui/label"
import "rc-slider/assets/index.css"

const CreateAccountLimit = () => {
  const [progress, setProgress] = useState(0)
  const marks = {
    0: "0%",
    25: "25%",
    50: "50%",
    75: "75%",
    100: "100%",
  }

  const handleProgressChange = (value: any) => {
    setProgress(value)
  }
  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Change Account Limit
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <div>
        <div>
          <Label className="font-semibold">Minimum Account Limit</Label>
          <Slider
            railStyle={{ backgroundColor: "#F2F2F2" }}
            trackStyle={{ backgroundColor: "#0F0F0F" }}
            dotStyle={{ display: "none" }}
            handleStyle={{
              backgroundColor: "#0F0F0F",
              borderColor: "white",
            }}
            min={0}
            max={100}
            value={progress}
            marks={marks}
            onChange={handleProgressChange}
          />
        </div>
      </div>
    </DialogContent>
  )
}

export default CreateAccountLimit
