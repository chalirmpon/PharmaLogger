# OV02C10 camera files in PharmaLogger: where they come from

Files: `ov02c10_settings.h`, `ov02c10_regs.h`, `ov02c10_types.h`, `ov02c10.h`, `ov02c10_compat.h`, `ov02c10_sensor.c`,
`ov02c10_ipa.c`, `ov02c10_table.c`, `ov02c10_p4.h`.

* `ov02c10_settings.h`, `ov02c10_regs.h`, `ov02c10_types.h`, `ov02c10.h`: Guition's OV02C10 driver files as published in
  github.com/wegi1/ESP32P4-JC4880P443C-I-W, with Espressif's `SPDX-License-Identifier: Apache-2.0` header. They came
  through github.com/sullb/esphome-p4-csi-camera (MIT License, below), which changed a few start values.
* `ov02c10_sensor.c`, `ov02c10_compat.h`: sullb's version of Guition's driver in the structure of Espressif's
  esp_cam_sensor drivers (Apache-2.0, SPDX header kept), as changed by Jeroen Peters (@Heronimonimo) in
  github.com/MaxGramser/tessera-plugins, folder `ov02c10` (exposure, gain and orientation on the sensor's own registers,
  chip id check). Changed for PharmaLogger in December 2026: the plugin registration and the whole-field mode are
  removed, `ov02c10_set_fps` and `ov02c10_frame_report` are called directly.
* `ov02c10_ipa.c`: made with Espressif's esp_ipa v2.3.0 generator from Guition's image tuning
  `ov02c10_default_p4_eco5.json`.
* `ov02c10_table.c`, `ov02c10_p4.h`: written for PharmaLogger, under Apache-2.0 like the files they belong to.

No other part of the tessera-plugins repository (GPL-3.0) is used here.

The Apache License 2.0 is at https://www.apache.org/licenses/LICENSE-2.0

## MIT License of sullb/esphome-p4-csi-camera

MIT License

Copyright (c) 2026 sullb

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
