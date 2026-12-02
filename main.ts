let Modus = 0
let Index = 0
basic.forever(function () {
    WaitUntilBlocks.waitUntilSoundLevelAbove(basic.rgb(basic.rgb(basic.rgb(basic.rgb(SCD40.get_temperature(SCD40.SCD40_T_UNIT.C), 255, basic.rgb(255, 255, 255)), 255, 255), 255, 255), 255, 255))
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    motor.RunMotors(motor.Steppers.M1_M2, 50)
    basic.showIcon(IconNames.Sad, 600)
    WaitUntilBlocks.waitUntilSoundLevelBelow(80)
    motor.servo(motor.Servos.S2, 0)
    WaitUntilBlocks.waitUntilPinPressed(TouchPin.P0)
    basic.showLeds(`
        . . . . .
        . . . . .
        # . # . #
        . . . . .
        . . . . .
        `)
    motor.stepperTurn_42(motor.Steppers.M1_M2, motor.Dir.CW, 0)
    led.plotBarGraph(
    0,
    0
    )
    Modus += 1
    SCD40.perform_factory_reset()
    WaitUntilBlocks.waitUntilSoundLevelBelow(80)
    display.writeString("Hi", input.compassHeading(), 0)
    basic.showLeds(`
        . . . . .
        . # . # .
        . . # . .
        # . . . #
        . # # # .
        `)
    Index = 0
    datalogger.log(datalogger.createCV("", 0))
    led.plotBarGraph(
    0,
    0
    )
    WaitUntilBlocks.waitUntilSoundLevelAbove(80)
    for (let Index = 0; Index <= 4; Index++) {
        display.writeString("", BosonKitV3.readAnalogSensor(BosonAnalogPins.P0), 0)
        motors.dualMotorPower(Motor.M0, 100)
    }
    BosonKitV3.writeDigitalPin(BosonPins.P0, 1)
})
