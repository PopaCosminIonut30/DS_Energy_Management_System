package com.example.device.controllers;

import com.example.device.dtos.DeviceDTO;
import com.example.device.entities.Device;
import com.example.device.services.DeviceService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/devices")
@CrossOrigin(origins = "*")
public class DeviceController {

    private final DeviceService deviceService;

    @Autowired
    public DeviceController(DeviceService deviceService) {
        this.deviceService = deviceService;
    }

    @GetMapping
    public ResponseEntity<List<DeviceDTO>> getAllDevices() {
        List<Device> devices = deviceService.findAll();
        List<DeviceDTO> dtos = devices.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<DeviceDTO> getDeviceById(@PathVariable Long id) {
        Device device = deviceService.findById(id);
        return ResponseEntity.ok(toDTO(device));
    }

    @PostMapping
    public ResponseEntity<DeviceDTO> createDevice(@Valid @RequestBody DeviceDTO dto) {
        Device device = toEntity(dto);
        Device created = deviceService.create(device);
        return ResponseEntity.status(HttpStatus.CREATED).body(toDTO(created));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DeviceDTO> updateDevice(@PathVariable Long id, @Valid @RequestBody DeviceDTO dto) {
        Device device = toEntity(dto);
        Device updated = deviceService.update(id, device);
        return ResponseEntity.ok(toDTO(updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDevice(@PathVariable Long id) {
        deviceService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{deviceId}/assign/{userId}")
    public ResponseEntity<DeviceDTO> assignDevice(@PathVariable Long deviceId, @PathVariable Long userId) {
        Device assigned = deviceService.assignToUser(deviceId, userId);
        return ResponseEntity.ok(toDTO(assigned));
    }

    @GetMapping("/my-devices")
    public ResponseEntity<List<DeviceDTO>> getMyDevices() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        Long userId = (Long) auth.getCredentials();

        List<Device> devices = deviceService.findByUserId(userId);
        List<DeviceDTO> dtos = devices.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    private DeviceDTO toDTO(Device device) {
        DeviceDTO dto = new DeviceDTO();
        dto.id = device.id;
        dto.name = device.name;
        dto.maximumConsumption = device.maximumConsumption;
        dto.assignedUserId = device.assignedUserId;
        return dto;
    }

    private Device toEntity(DeviceDTO dto) {
        Device device = new Device();
        device.name = dto.name;
        device.maximumConsumption = dto.maximumConsumption;
        device.assignedUserId = dto.assignedUserId;
        return device;
    }
}