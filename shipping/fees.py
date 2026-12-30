def shipping_fee(weight_g, destination, speed, order_value):
    if type(weight_g) is not int:
        raise ValueError("weight_g")
    if weight_g < 1 or weight_g > 30000:
        raise ValueError("weight_g")
    if type(order_value) is not int or order_value < 0:
        raise ValueError("order_value")
    if destination not in ("local", "national", "remote"):
        raise ValueError("destination")
    if speed not in ("standard", "express"):
        raise ValueError("speed")

    a = 0
    b = 0
    if weight_g <= 2000:
        if weight_g <= 500:
            a = 40
        else:
            a = 70
    else:
        if weight_g <= 5000:
            a = 120
        else:
            x = weight_g - 5000
            a = 120 + 20 * (x // 1000)
            if x % 1000 != 0:
                a = a + 20

    if destination == "local":
        if speed == "express":
            a += 60
        else:
            if order_value >= 2000:
                a = 0
    else:
        if destination == "national":
            a = a + 30
            if speed == "standard":
                if order_value >= 2000:
                    a = 0
            else:
                a += 60
        else:
            b = 90
            if speed == "express":
                raise ValueError("speed")
            else:
                if order_value >= 2000:
                    a = 0

    if destination == "remote":
        return a + b
    else:
        return a
