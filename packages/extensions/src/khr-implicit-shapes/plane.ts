import { ExtensionProperty, PropertyType, type IProperty } from '@gltf-transform/core';
import { KHR_IMPLICIT_SHAPES } from '../constants.js';

interface IPlane extends IProperty {
    doubleSided: boolean;
    sizeX: number;
    sizeZ: number;
}

/**
 * A plane centered at the origin in local space, with normal along
 * the +Y axis in local space, optionally with finite extents and
 * may be double or single-sided. See {@link KHRImplicitShapes}.
 * 
 * Properties:
 * - {@link Plane.getDoubleSided doubleSided} - Specifies whether the plane is double sided.
 * - {@link Plane.getSizeX sizeX} - The extents along the X axis in local space. If not provided, this dimension should be considered infinite.
 * - {@link Plane.getSizeZ sizeZ} - The extents along the Z axis in local space. If not provided, this dimension should be considered infinite.
 */
export class Plane extends ExtensionProperty<IPlane> {
    public static EXTENSION_NAME = KHR_IMPLICIT_SHAPES;
    public declare extensionName: typeof KHR_IMPLICIT_SHAPES;
    public declare propertyType: 'Plane';
    public declare parentTypes: [PropertyType.NODE];

    protected init(): void {
        this.extensionName = KHR_IMPLICIT_SHAPES;
        this.propertyType = 'Plane';
        this.parentTypes = [PropertyType.NODE];
    }

    protected getDefaults(): IPlane {
        return Object.assign(super.getDefaults() as IProperty, {
            doubleSided: false,
            sizeX: 0.0,
            sizeZ: 0.0
        });
    }

    public getType(): 'plane' {
        return 'plane';
    }

    /** Whether the plane is double sided. */
    public getDoubleSided(): boolean {
        return this.get('doubleSided');
    }

    /** Whether the plane is double sided. */
    public setDoubleSided(doubleSided: boolean): this {
        return this.set('doubleSided', doubleSided);
    }

    /** The extents along the X axis in local space.*/
    public getSizeX(): number {
        return this.get('sizeX');
    }

    /** The extents along the X axis in local space.*/
    public setSizeX(sizeX: number): this {
        return this.set('sizeX', sizeX);
    }

    /** The extents along the Z axis in local space.*/
    public getSizeZ(): number {
        return this.get('sizeZ');
    }

    /** The extents along the Z axis in local space.*/
    public setSizeZ(sizeZ: number): this {
        return this.set('sizeZ', sizeZ);
    }
} 