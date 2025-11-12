package com.example.device.services;

import com.example.device.entities.Device;
import com.example.device.repositories.DeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DeviceService {

    private final DeviceRepository deviceRepository;

    @Autowired
    public DeviceService(DeviceRepository deviceRepository) {
        this.deviceRepository = deviceRepository;
    }

    public List<Device> findAll() {
        return deviceRepository.findAll();
    }

    public Device findById(Long id) {
        return deviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found"));
    }

    public Device create(Device device) {
        return deviceRepository.save(device);
    }

    public Device update(Long id, Device device) {
        Device existing = findById(id);
        existing.name = device.name;
        existing.maximumConsumption = device.maximumConsumption;
        existing.assignedUserId = device.assignedUserId;
        return deviceRepository.save(existing);
    }

    public void delete(Long id) {
        deviceRepository.deleteById(id);
    }

    public Device assignToUser(Long deviceId, Long userId) {
        Device device = findById(deviceId);
        device.assignedUserId = userId;
        return deviceRepository.save(device);
    }

    public List<Device> findByUserId(Long userId) {
        return deviceRepository.findByAssignedUserId(userId);
    }
}