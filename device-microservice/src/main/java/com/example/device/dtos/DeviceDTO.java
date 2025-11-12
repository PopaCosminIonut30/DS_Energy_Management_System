package com.example.device.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class DeviceDTO {
    public Long id;

    @NotBlank
    public String name;

    @NotNull
    public Double maximumConsumption;

    public Long assignedUserId;
}